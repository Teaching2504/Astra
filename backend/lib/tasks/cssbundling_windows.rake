if Gem.win_platform? && defined?(Cssbundling::Tasks)
  module Cssbundling
    module Tasks
      private

      def tool_exists?(tool)
        system("where #{tool} > NUL 2>&1")
      end
    end
  end
end
